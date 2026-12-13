"""Idempotent startup seeding (built-in caption styles and optional demo account)."""
from __future__ import annotations

import logging
import secrets
from datetime import datetime, timezone

from sqlalchemy import func, select

from .config import settings
from .database import session_scope
from .models import CaptionStyle, Membership, User, Workspace
from .security import hash_password
from .services.captions import BUILTIN_STYLES

logger = logging.getLogger("fireclip.seed")


def seed_builtin_caption_styles() -> None:
    with session_scope() as db:
        existing = {
            style.name
            for style in db.scalars(select(CaptionStyle).where(CaptionStyle.is_builtin.is_(True)))
        }
        for name, config in BUILTIN_STYLES:
            if name in existing:
                continue
            db.add(CaptionStyle(workspace_id=None, name=name, is_builtin=True, config=config))
        logger.info("Built-in caption styles are ready")


def seed_demo_account() -> None:
    """Create a demo account + workspace when DEMO_MODE=true in .env."""
    if not settings.demo_mode:
        return
    email = settings.demo_email.lower().strip()
    if not email:
        return
    with session_scope() as db:
        existing = db.scalar(select(User).where(func.lower(User.email) == email))
        if existing:
            return
        user = User(
            email=email,
            password_hash=hash_password(settings.demo_password),
            name=settings.demo_name.strip() or "Demo Creator",
            email_verified_at=datetime.now(timezone.utc),
        )
        db.add(user)
        db.flush()
        workspace = Workspace(
            name="FireClip Demo",
            slug=f"fireclip-demo-{secrets.token_hex(3)}",
            owner_id=user.id,
            plan="creator",
        )
        db.add(workspace)
        db.flush()
        db.add(Membership(workspace_id=workspace.id, user_id=user.id, role="owner"))
        logger.info("Demo account created (%s)", email)
