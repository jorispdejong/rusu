# Q1

This repository will take Rusu from its own releases, like any other project. A project sees that something is new by the version number alone. Today every release is published again under the same number, `v0.1.0`, until you say the first version is done. A project that already holds `v0.1.0` is then told it is up to date, although the release changed.

How are releases numbered from now on?

- **Option 1:** every release gets a new number, such as `v0.1.1` and then `v0.1.2`, and a published number is never used again
- **Option 2:** releases stay `v0.1.0` until the first version is done, and this repository starts to upgrade from releases only then
- **Option 3:** releases stay `v0.1.0`, and Rusu also records the commit of a release, so an upgrade sees that the same number holds something new

**Answer:**
