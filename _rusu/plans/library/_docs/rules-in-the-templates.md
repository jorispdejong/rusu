# The kinds of rule the templates hold

This is what a reading of every file in `library/conventions/` shows, held against the copies that projects made of them. The projects are those of the maintainer, read in their own repositories: this one, a React app on Vite with a Bun backend, a TypeScript project without a frontend, and a Python project without a service.

## A rule of one project or of another part of the stack

A project that uses only the part the template is named after finds the rule false, or finds that it points at nothing. The copies replaced or dropped nearly all of these.

- **`typescript-react`** names `cn()`, `toast`, the shadcn `Skeleton`, `QueryResult<T>`, a bearer token check, virtual mocks of `@workspace/ui` and jest. It also covers React, Next.js and Zustand in one file. The app on Vite dropped every rule of Next.js, and this repository dropped every rule of Zustand.
- **`typescript-unit-tests`** writes its examples and its mocks in jest. Both projects that run their tests with Bun rewrote them.
- **`python-fastapi`** asks for a `user_id` on every log call and for a logger name from a shared constant.
- **`python-best-practices`** has rules on logging, on async code and on databases. The project without a service dropped them. It also asks for `X | None` and `typing.assert_never`, which that project cannot use in its packages on Python 3.9.
- **`supabase`** needs `python-best-practices` in the index and has a section on query chains in Python. A TypeScript project on Supabase holds no Python. It also describes one layout of an app with its API backend.
- **`playwright`** assumes a sign-in page, a test account and a database. This repository has none of them, and rewrote the file.
- **`typescript-test-scripts`** assumes an admin client of a database and a backend API.
- **`langsmith`** finds a run by the name LangGraph gives it, and links to the Python templates.

## A matter of choice

The rule fits any project on the part, and a good project may do otherwise. The two copies of `typescript-react` kept these almost unchanged.

- **No `useMemo` and no `React.memo`.** React calls `useMemo` valuable for a calculation that is noticeably slow, for a prop of a component wrapped in `memo`, and for a value another Hook depends on. It sees no benefit in other cases ([useMemo](https://react.dev/reference/react/useMemo)). For new code it recommends relying on the React Compiler, with `useMemo` where precise control is needed ([React Compiler 1.0](https://react.dev/blog/2025/10/07/react-compiler-1)). The compiler is an optional addition to React ([introduction](https://react.dev/learn/react-compiler/introduction)), and Next.js has it behind the option `reactCompiler` ([reactCompiler](https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler)). Neither project that kept the ban runs the compiler.
- **Names and shapes,** such as `handleClose`, `onOpenChange`, props as an `interface`, and a hook that returns an object.
- **Sizes and structure,** such as a file under about 200 lines and no barrel files.

## A fact of the part

The sentence is true wherever the part is used, such as the limit of 100 on `list_runs` of LangSmith or that `cookies()` of Next.js fails outside a request. A fact can hold for some versions only, such as the import that the dev server of Turbopack leaves without a binding.

## A rule of Rusu

The sentence follows from Rusu itself and holds in every project that can take a template, such as code without comments and a code tree that follows the plan tree.
