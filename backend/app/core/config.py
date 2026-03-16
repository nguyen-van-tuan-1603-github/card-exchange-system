from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "System Exchange Card API"
    app_env: str = "development"
    app_debug: bool = True
    database_url: str = "postgresql+psycopg://exchange_card_user:exchange_card_password@localhost:5432/exchange_card_db"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )


settings = Settings()
