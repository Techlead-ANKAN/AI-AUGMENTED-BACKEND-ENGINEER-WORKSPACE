from app.services.user import get_user_by_username


class QueryStub:
    def __init__(self, user):
        self.user = user

    def filter(self, *conditions):
        return self

    def first(self):
        return self.user


class SessionStub:
    def __init__(self, user):
        self.user = user

    def query(self, model):
        return QueryStub(self.user)


def test_get_user_by_username_returns_matching_user():
    user = object()

    assert get_user_by_username(SessionStub(user), "piu") is user


def test_get_user_by_username_returns_none_when_user_is_missing():
    assert get_user_by_username(SessionStub(None), "piu") is None
