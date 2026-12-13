"""Idempotent startup seeding (built-in caption styles and optional demo account + showcase data)."""
from __future__ import annotations

import logging
import secrets
from datetime import datetime, timedelta, timezone

from sqlalchemy import func, select

from .config import settings
from .database import session_scope
from .models import (
    AiAnalysis,
    CandidateClip,
    Campaign,
    CaptionStyle,
    EditingProject,
    LiveStream,
    Membership,
    Notification,
    Project,
    SourceVideo,
    UsageRecord,
    User,
    Workspace,
)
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


def _seed_demo_showcase_data(db, workspace: Workspace, user: User) -> None:
    """Populate realistic showcase data inside the demo workspace (DEMO_MODE only)."""
    existing_videos = db.scalar(
        select(func.count(SourceVideo.id)).where(SourceVideo.workspace_id == workspace.id)
    )
    if existing_videos and existing_videos > 0:
        return

    now = datetime.now(timezone.utc)
    bounce_style = db.scalar(
        select(CaptionStyle).where(CaptionStyle.is_builtin.is_(True), CaptionStyle.name == "Bounce")
    )
    clean_style = db.scalar(
        select(CaptionStyle).where(CaptionStyle.is_builtin.is_(True), CaptionStyle.name == "Clean")
    )

    project = Project(
        workspace_id=workspace.id,
        name="Weekly Stream Highlights",
        description="Showcase project with pre-scored VODs, clips, and live monitors.",
        created_by=user.id,
    )
    db.add(project)
    db.flush()

    camp_gaming = Campaign(
        workspace_id=workspace.id,
        created_by=user.id,
        name="Nightly Ranked Clips",
        description="Fast-paced gaming highlights formatted for YouTube Shorts and TikTok.",
        brief="Capture 20s to 45s clutches, reactions, and high-loudness peaks. Keep hooks under 6 words.",
        status="active",
        aspect_ratio="9:16",
        target_duration_ms=38000,
        clip_count=6,
        min_score=75,
        caption_style_id=bounce_style.id if bounce_style else None,
        auto_approve=True,
        auto_render=False,
        auto_publish=False,
        publish_privacy="public",
        source="internal",
        brand={"hashtags": "#gaming #clutch #shorts", "label": "Creator Series"},
    )
    camp_podcast = Campaign(
        workspace_id=workspace.id,
        created_by=user.id,
        name="Founder Podcast Shorts",
        description="Clean split-frame insights and storytelling clips from weekly episodes.",
        brief="Select self-contained takes with strong opening claims and clean payoffs.",
        status="active",
        aspect_ratio="9:16",
        target_duration_ms=52000,
        clip_count=5,
        min_score=78,
        caption_style_id=clean_style.id if clean_style else None,
        auto_approve=False,
        auto_render=False,
        auto_publish=False,
        publish_privacy="public",
        source="internal",
        brand={"hashtags": "#podcast #startups #reels", "label": "Weekly Pod"},
    )
    db.add_all([camp_gaming, camp_podcast])
    db.flush()

    v1 = SourceVideo(
        workspace_id=workspace.id,
        project_id=project.id,
        campaign_id=camp_gaming.id,
        created_by=user.id,
        title="Late Night Ranked Clutch Session (Twitch VOD)",
        description="Full 2-hour ranked stream with multiple overtime rounds and live chat reactions.",
        source_type="url",
        source_url="https://www.twitch.tv/videos/000000001",
        mime_type="video/mp4",
        size_bytes=2_140_000_000,
        duration_seconds=7420.0,
        width=1920,
        height=1080,
        fps=60.0,
        has_audio=True,
        language="en",
        status="ready",
        progress=100.0,
        metadata_extra={"demo": True, "platform": "twitch"},
        created_at=now - timedelta(hours=18),
    )
    v2 = SourceVideo(
        workspace_id=workspace.id,
        project_id=project.id,
        campaign_id=camp_podcast.id,
        created_by=user.id,
        title="Building a Profitable SaaS in Public: Ep 14",
        description="Deep dive on pricing experiments, retention metrics, and cutting churn in half.",
        source_type="url",
        source_url="https://www.youtube.com/watch?v=demo0000014",
        mime_type="video/mp4",
        size_bytes=1_280_000_000,
        duration_seconds=3815.0,
        width=1920,
        height=1080,
        fps=30.0,
        has_audio=True,
        language="en",
        status="ready",
        progress=100.0,
        metadata_extra={"demo": True, "platform": "youtube"},
        created_at=now - timedelta(days=2),
    )
    v3 = SourceVideo(
        workspace_id=workspace.id,
        project_id=project.id,
        campaign_id=camp_gaming.id,
        created_by=user.id,
        title="Live Q&A and Community Setup Review",
        description="Reviewing viewer setups, answering workflow questions, and live clip tests.",
        source_type="upload",
        original_filename="community-qa-demo.mp4",
        mime_type="video/mp4",
        size_bytes=845_000_000,
        duration_seconds=2640.0,
        width=1920,
        height=1080,
        fps=60.0,
        has_audio=True,
        language="en",
        status="ready",
        progress=100.0,
        metadata_extra={"demo": True, "platform": "upload"},
        created_at=now - timedelta(days=4),
    )
    db.add_all([v1, v2, v3])
    db.flush()

    a1 = AiAnalysis(
        video_id=v1.id,
        workspace_id=workspace.id,
        provider="heuristic",
        model="fireclip-signals-v1",
        status="completed",
        summary="Three high-intensity overtime clutches and one comedic team wipe with sharp audio peaks.",
        topics=["clutch", "overtime", "reaction", "valorant"],
        target_duration_ms=38000,
        clip_count=3,
    )
    a2 = AiAnalysis(
        video_id=v2.id,
        workspace_id=workspace.id,
        provider="heuristic",
        model="fireclip-signals-v1",
        status="completed",
        summary="Strong opening hooks around SaaS pricing psychology and retention loops.",
        topics=["pricing", "retention", "founders", "growth"],
        target_duration_ms=52000,
        clip_count=2,
    )
    a3 = AiAnalysis(
        video_id=v3.id,
        workspace_id=workspace.id,
        provider="heuristic",
        model="fireclip-signals-v1",
        status="completed",
        summary="Clear Q&A segment explaining automated live clipping buffers in under 30 seconds.",
        topics=["workflow", "audio setup", "live clipping"],
        target_duration_ms=35000,
        clip_count=1,
    )
    db.add_all([a1, a2, a3])
    db.flush()

    clips_spec = [
        dict(
            video_id=v1.id,
            analysis_id=a1.id,
            start_ms=1_420_000,
            end_ms=1_454_000,
            duration_ms=34000,
            title="1v4 Overtime Clutch With 0.4 Seconds Left",
            description="Chat exploded right after the smoke defuse fake.",
            hook="No way he actually stuck that defuse",
            transcript_text="Okay wait, hear me out. Two on site, no utility left. He faked once... NO WAY, HE STUCK IT!",
            explanation="Strongest loudness spike in the VOD combined with instant hook phrase and fast payoff under 35s.",
            virality_score=96.0,
            engagement_potential=94.0,
            signals={"loudness": 0.97, "hook": 0.95, "pacing": 0.92, "clarity": 0.91},
            content={"hashtags": ["#valorant", "#clutch", "#gaming"], "cta": "Follow for nightly clutches"},
            status="approved",
            created_at=now - timedelta(hours=16),
        ),
        dict(
            video_id=v2.id,
            analysis_id=a2.id,
            start_ms=815_000,
            end_ms=862_000,
            duration_ms=47000,
            title="Why Doubling Our Price Cut Churn In Half",
            description="Clear pricing insight that directly addresses early-stage founders.",
            hook="We doubled our price and cancellations dropped",
            transcript_text="Everyone told us raising prices would kill signups. Instead, churn fell by half in 60 days because we attracted serious teams.",
            explanation="Contrarian opening claim followed by concrete metric and clean resolution.",
            virality_score=91.5,
            engagement_potential=89.0,
            signals={"loudness": 0.72, "hook": 0.96, "pacing": 0.85, "clarity": 0.94},
            content={"hashtags": ["#saas", "#startups", "#pricing"], "cta": "Save this for your next launch"},
            status="approved",
            created_at=now - timedelta(days=1, hours=20),
        ),
        dict(
            video_id=v1.id,
            analysis_id=a1.id,
            start_ms=3_180_000,
            end_ms=3_212_000,
            duration_ms=32000,
            title="Accidental Mid-Air Flick Shot Reaction",
            description="Instant laughter and replay reaction right after the jump shot.",
            hook="Wait watch that replay in slow motion",
            transcript_text="I didn't even mean to shoot! Bro, check the replay right now, that pixel wasn't even on my screen.",
            explanation="High replay value with sudden energy shift and concise 32-second structure.",
            virality_score=88.0,
            engagement_potential=86.5,
            signals={"loudness": 0.90, "hook": 0.86, "pacing": 0.89, "clarity": 0.84},
            content={"hashtags": ["#fps", "#clips", "#twitch"], "cta": "Would you report that shot?"},
            status="suggested",
            created_at=now - timedelta(hours=14),
        ),
        dict(
            video_id=v2.id,
            analysis_id=a2.id,
            start_ms=2_240_000,
            end_ms=2_291_000,
            duration_ms=51000,
            title="The First 3 Seconds Rule For Retention",
            description="Breaking down why most podcast clips lose half their audience before the punchline.",
            hook="Cut your intro if you want views",
            transcript_text="Stop saying hey guys welcome back. Start directly on the tension so the viewer has a reason to stay past second three.",
            explanation="Actionable advice with strong share potential for creator audiences.",
            virality_score=84.5,
            engagement_potential=83.0,
            signals={"loudness": 0.68, "hook": 0.90, "pacing": 0.81, "clarity": 0.92},
            content={"hashtags": ["#contentcreator", "#shorts", "#editing"], "cta": "Try this on your next clip"},
            status="suggested",
            created_at=now - timedelta(days=1, hours=12),
        ),
        dict(
            video_id=v3.id,
            analysis_id=a3.id,
            start_ms=940_000,
            end_ms=974_000,
            duration_ms=34000,
            title="How We Auto-Clip Live Streams In 30 Seconds",
            description="Quick walkthrough of rolling buffers and audio peak triggers.",
            hook="Here is how the live buffer actually works",
            transcript_text="We keep a rolling buffer of the stream so the moment chat spikes or the host yells, the last 30 seconds are already ready to caption.",
            explanation="Direct tutorial segment with crisp pacing and zero filler.",
            virality_score=81.0,
            engagement_potential=79.5,
            signals={"loudness": 0.74, "hook": 0.82, "pacing": 0.80, "clarity": 0.90},
            content={"hashtags": ["#streaming", "#automation", "#creators"], "cta": "Bookmark this workflow"},
            status="suggested",
            created_at=now - timedelta(days=3),
        ),
        dict(
            video_id=v1.id,
            analysis_id=a1.id,
            start_ms=5_400_000,
            end_ms=5_429_000,
            duration_ms=29000,
            title="Queue Talk Between Matches",
            description="Lower energy filler banter flagged for optional trim.",
            hook="What map are we even playing next",
            transcript_text="Hold on let me grab water before we queue again, chat what do you want to see next?",
            explanation="Lower hook density and minimal motion compared to top-ranked moments.",
            virality_score=62.0,
            engagement_potential=58.0,
            signals={"loudness": 0.45, "hook": 0.52, "pacing": 0.60, "clarity": 0.76},
            content={"hashtags": ["#stream"], "cta": ""},
            status="rejected",
            created_at=now - timedelta(hours=10),
        ),
    ]

    created_clips = []
    for spec in clips_spec:
        clip = CandidateClip(
            workspace_id=workspace.id,
            aspect_ratio="9:16",
            source="ai",
            **spec,
        )
        db.add(clip)
        created_clips.append(clip)
    db.flush()

    # Two draft editing projects linked to the approved clips
    db.add_all(
        [
            EditingProject(
                workspace_id=workspace.id,
                video_id=v1.id,
                campaign_id=camp_gaming.id,
                clip_id=created_clips[0].id,
                created_by=user.id,
                name="1v4 Overtime Clutch (9:16)",
                aspect_ratio="9:16",
                width=1080,
                height=1920,
                trim_start_ms=1_420_000,
                trim_end_ms=1_454_000,
                caption_style_id=bounce_style.id if bounce_style else None,
                captions_enabled=True,
                layout={"mode": "cam_on_top"},
                status="draft",
            ),
            EditingProject(
                workspace_id=workspace.id,
                video_id=v2.id,
                campaign_id=camp_podcast.id,
                clip_id=created_clips[1].id,
                created_by=user.id,
                name="Doubling Price Cut Churn (9:16)",
                aspect_ratio="9:16",
                width=1080,
                height=1920,
                trim_start_ms=815_000,
                trim_end_ms=862_000,
                caption_style_id=clean_style.id if clean_style else None,
                captions_enabled=True,
                layout={"mode": "podcast_split"},
                status="draft",
            ),
        ]
    )

    # Monitored live streams (demo placeholders)
    db.add_all(
        [
            LiveStream(
                workspace_id=workspace.id,
                created_by=user.id,
                platform="twitch",
                url="https://www.twitch.tv/fireclip_demo_gaming",
                title="Evening Ranked Grind (Demo)",
                status="monitoring",
                campaign_id=camp_gaming.id,
                auto_record=False,
                auto_clip=True,
                last_checked_at=now - timedelta(minutes=8),
            ),
            LiveStream(
                workspace_id=workspace.id,
                created_by=user.id,
                platform="kick",
                url="https://kick.com/fireclip_demo_talk",
                title="Creator Studio Live Q&A (Demo)",
                status="monitoring",
                campaign_id=camp_podcast.id,
                auto_record=False,
                auto_clip=True,
                last_checked_at=now - timedelta(minutes=12),
            ),
        ]
    )

    # Usage metrics so Overview / Usage pages look populated
    db.add_all(
        [
            UsageRecord(
                workspace_id=workspace.id,
                kind="transcription",
                quantity=231.0,
                provider="faster_whisper",
                detail={"demo": True, "videos": 3},
                created_at=now - timedelta(days=1),
            ),
            UsageRecord(
                workspace_id=workspace.id,
                kind="ai",
                quantity=6.0,
                provider="heuristic",
                detail={"demo": True, "clips_scored": 6},
                created_at=now - timedelta(hours=14),
            ),
            UsageRecord(
                workspace_id=workspace.id,
                kind="render_seconds",
                quantity=142.0,
                provider="ffmpeg",
                detail={"demo": True, "exports": 3},
                created_at=now - timedelta(hours=8),
            ),
        ]
    )

    # Helpful notifications
    db.add_all(
        [
            Notification(
                workspace_id=workspace.id,
                user_id=user.id,
                type="info",
                title="Welcome to FireClip Demo",
                body="Sample VODs, scored clips, campaigns, and live monitors are pre-loaded so you can explore every screen.",
                created_at=now - timedelta(hours=2),
            ),
            Notification(
                workspace_id=workspace.id,
                user_id=user.id,
                type="success",
                title="6 candidate clips ready to review",
                body="Top moment scored 96/100: 1v4 Overtime Clutch With 0.4 Seconds Left.",
                created_at=now - timedelta(hours=1),
            ),
        ]
    )

    logger.info("Demo showcase data seeded for workspace %s", workspace.name)


def seed_demo_account() -> None:
    """Create a demo account + workspace + showcase data when DEMO_MODE=true in .env."""
    if not settings.demo_mode:
        return
    email = settings.demo_email.lower().strip()
    if not email:
        return
    with session_scope() as db:
        user = db.scalar(select(User).where(func.lower(User.email) == email))
        if not user:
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
        else:
            workspace = db.scalar(
                select(Workspace).where(Workspace.owner_id == user.id).order_by(Workspace.created_at.asc())
            )
            if not workspace:
                workspace = Workspace(
                    name="FireClip Demo",
                    slug=f"fireclip-demo-{secrets.token_hex(3)}",
                    owner_id=user.id,
                    plan="creator",
                )
                db.add(workspace)
                db.flush()
                db.add(Membership(workspace_id=workspace.id, user_id=user.id, role="owner"))

        _seed_demo_showcase_data(db, workspace, user)
