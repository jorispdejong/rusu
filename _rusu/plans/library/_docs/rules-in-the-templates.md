# The kinds of rule the templates hold

This is what a reading of the templates in `library/conventions/` shows, held against the copies that projects made of them. The projects are those of the maintainer, read in their own repositories: this one, a React app on Vite with a Bun backend, a TypeScript project without a frontend, and a Python project without a service.

## A rule of one project or of another part of the stack

A project that uses only the part the template is named after finds such a rule false, or finds that it points at nothing. The copies replaced or dropped nearly all of them. These are the forms it takes.

- **A name only one project has,** such as `cn()`, `QueryResult<T>`, a package `@workspace/ui` or a `user_id` on every log call.
- **A tool beside the part,** such as jest in a text on unit tests. Both projects that run their tests with Bun rewrote such examples.
- **A framework or library that often comes with the part,** such as Next.js or Zustand with React. The app on Vite uses no Next.js, and this repository uses no Zustand.
- **A kind of project,** such as logging and async code in a text on Python. The project without a service dropped both.
- **A language version,** such as `X | None` and `typing.assert_never`, which a package on Python 3.9 cannot use.
- **A feature of the product,** such as a sign-in page and a database in a text on Playwright. This repository has neither.

## A matter of choice

The rule fits any project on the part, and a good project may do otherwise. The two copies of `typescript-react` kept these almost unchanged.

- **No `useMemo` and no `React.memo`.** React calls `useMemo` valuable for a calculation that is noticeably slow, for a prop of a component wrapped in `memo`, and for a value another Hook depends on. It sees no benefit in other cases ([useMemo](https://react.dev/reference/react/useMemo)). For new code it recommends relying on the React Compiler, with `useMemo` where precise control is needed ([React Compiler 1.0](https://react.dev/blog/2025/10/07/react-compiler-1)). The compiler is an optional addition to React ([introduction](https://react.dev/learn/react-compiler/introduction)), and Next.js has it behind the option `reactCompiler` ([reactCompiler](https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler)). Neither project that kept the ban runs the compiler.
- **Names and shapes,** such as `handleClose`, `onOpenChange`, props as an `interface`, and a hook that returns an object.
- **Sizes and structure,** such as a file under about 200 lines and no barrel files.

## A fact of the part

The sentence is true wherever the part is used, such as the limit of 100 on `list_runs` of LangSmith or that `cookies()` of Next.js fails outside a request. A fact can hold for some versions only. The dev server of Turbopack in Next.js 15.3.0 leaves an import without a binding when it is used only after a loop that ends in a `return`. Next.js 15.5.4 and 16.5.3 do not, tried in a minimal app, so the templates hold no rule on it.

## A rule of Rusu

The sentence follows from Rusu itself and holds in every project that can take a template, such as code without comments and a code tree that follows the plan tree.
