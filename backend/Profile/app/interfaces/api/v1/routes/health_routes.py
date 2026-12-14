from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from app.config.database import get_session
from app.config.readiness import check_dependencies
from app.config.settings import Settings, get_settings

router = APIRouter()


@router.get("/health")
def health(response: Response) -> dict[str, str]:
    """Report process liveness independently of storage availability."""
    response.headers["Cache-Control"] = "no-store"
    return {"status": "ok"}


@router.get("/health/db", responses={503: {"description": "Dependencies unavailable"}})
def health_db(
    response: Response,
    session: Session = Depends(get_session),
    settings: Settings = Depends(get_settings),
) -> dict[str, str]:
    """Check deployment readiness without disclosing dependency details."""
    response.headers["Cache-Control"] = "no-store"
    try:
        check_dependencies(settings, session)
    except Exception:
        raise HTTPException(
            status_code=503,
            detail="Profile dependencies are unavailable.",
            headers={"Cache-Control": "no-store"},
        ) from None
    return {"status": "ok"}
