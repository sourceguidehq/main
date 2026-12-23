# SourceGuide Project

Welcome to SourceGuide – your hub for navigating the expansive realm of open-source opportunities. Discover projects, connect with mentors, and become a part of the thriving open-source community!

## Table of Contents

- [Introduction](#introduction)
- [Usage](#usage)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)
- [Contributors](#contributors)

## Introduction
SourceGuide is your gateway to the world of open-source software development. Whether you're a seasoned developer looking for new projects or a newcomer eager to explore and contribute, SourceGuide has something for everyone. Discover opportunities, connect with like-minded individuals, and make a meaningful impact on the open-source community.

## Usage

To use SourceGuide effectively, follow these tips:

1. **Explore the "Issues" Section:**
   - Find beginner-friendly tasks and GSOC issues by exploring our "Issues" section.

2. **Connect on Discord:**
   - Join our Discord channel to seek help, collaborate with the community, and stay connected.

3. **Stay Updated on GitHub:**
   - Keep track of the latest announcements and discussions by following our GitHub repository.

4. **Contribute and Innovate:**
   - Contribute to ongoing projects or start your own initiatives. Your contributions make a difference!

## Development

You need Node.js 18.17 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Before you open a pull request, run:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Settings are optional and listed in [`.env.example`](.env.example). Set `GITHUB_TOKEN` in production: every new combination of filters is a GitHub search, and without a token GitHub allows only about 10 a minute.

`npm test` uses Node's built-in test runner. The "Best to start with" order on the issues page lives in [`lib/ranking.ts`](lib/ranking.ts).

**Adding content**

- Organizations: these come from Google's official list, so don't edit `data/` by hand. Once Google announces a new year, run `npm run update:gsoc -- 2027` with that year. Run `npm run update:gsoc` now and then to refresh repository languages.
- Programs: add an entry to `public/programs.json`. `stipend` is `Yes`, `No` or `Varies`.
- Social, Discord and donation links: edit `lib/site.ts`.

## Contributing

We welcome contributions from the community! If you'd like to contribute to the project, please read our [Contributing Guide](CONTRIBUTING.md) for detailed instructions.

## License

SourceGuide is licensed under the [MIT License](LICENSE). Feel free to use, modify, and distribute the code for both personal and commercial projects. Make sure to include the original license in your derivatives.

By contributing to this project, you agree that your contributions will be licensed under the MIT License.

Happy coding!

## Contributors

We appreciate all the contributors who have helped make SourceGuide better. Here is a list of amazing individuals:
<center> 
<table>
  <thead>
    <tr>
      <th>Contributor</th>
      <th>GitHub Profile</th>
      <th>Profile Image</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Ezhill Ragesh</td>
      <td><a href="https://github.com/ezhillragesh">GitHub</a></td>
      <td><img src="https://github.com/ezhillragesh.png" width="30" height="30" alt="Ezhill Ragesh"></td>
    </tr>
    <tr>
      <td>Adhitya Nantish</td>
      <td><a href="https://github.com/ashura-code">GitHub</a></td>
      <td><img src="https://github.com/ashura-code.png" width="30" height="30" alt="Adithya Nandish"></td>
    </tr>
  </tbody>
</table></center>

If you've contributed and would like to be included in this list, please follow our [Contribution Guidelines](CONTRIBUTING.md).
