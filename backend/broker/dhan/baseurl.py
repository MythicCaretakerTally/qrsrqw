# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
BASE_URL = "https://api.dhan.co"


def get_url(endpoint: str) -> str:
    if not endpoint.startswith("/"):
        endpoint = "/" + endpoint
    return BASE_URL + endpoint
