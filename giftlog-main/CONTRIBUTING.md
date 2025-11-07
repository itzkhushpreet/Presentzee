# Contributing to GiftLog

Thank you for your interest in contributing to GiftLog! This document provides guidelines for
contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Respect different viewpoints and experiences

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:

- Clear description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Environment details (OS, browser, Node version)

### Suggesting Features

Feature suggestions are welcome! Please:

- Check if the feature already exists or is planned
- Clearly describe the feature and its benefits
- Provide examples or mockups if possible

### Pull Requests

1. **Fork the repository**
2. **Create a branch** for your feature/fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes**
4. **Test thoroughly**
5. **Commit with clear messages**:
   ```bash
   git commit -m "Add feature: description"
   ```
6. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```
7. **Create a Pull Request**

### Code Style

#### JavaScript/React

- Use ES6+ syntax
- Use functional components with hooks
- Follow existing code structure
- Add comments for complex logic
- Use meaningful variable names

#### CSS/Tailwind

- Use Tailwind utility classes when possible
- Keep custom CSS minimal
- Follow mobile-first approach

#### Commits

- Use present tense ("Add feature" not "Added feature")
- Be descriptive but concise
- Reference issues when applicable

### Testing

Before submitting:

- Test your changes locally
- Check for console errors
- Test on different screen sizes
- Verify authentication flows work
- Test database operations

### Documentation

- Update README.md if needed
- Update SETUP.md for setup changes
- Add JSDoc comments for new functions
- Document any new environment variables

## Project Structure

```
giftlog/
├── client/           # React frontend
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── store/       # Redux state
│   │   ├── services/    # API services
│   │   └── utils/       # Utilities
│   └── public/
├── server/           # Express backend
│   └── src/
│       ├── routes/      # API routes
│       └── middleware/  # Custom middleware
└── docs/            # Documentation
```

## Getting Help

- Read the [README.md](README.md)
- Check [SETUP.md](SETUP.md) for setup issues
- Open an issue for questions

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing to GiftLog! 🎁
