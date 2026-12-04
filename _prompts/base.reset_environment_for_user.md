Reset one user's development environment by running [`services/api/test_v2_purge_dev_user.py`](../services/api/test_v2_purge_dev_user.py) from `services/api` with `uv run test_v2_purge_dev_user.py`.

Do not proceed until I have given you one specific `auth.users` id. If no id is given, ask for it and stop. Never run the reset for all users, for several users at once, or for a user matched by email or name. Set `USER_ID` in the script to exactly the id I gave before running it, and never commit that change.

Report the printed `remaining` counts and any failed deletes.
