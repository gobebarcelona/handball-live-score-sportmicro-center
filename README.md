<!-- campaign-validation-warning:start -->
> **Validation warning:** Automated build or test validation did not pass before publication. This project may not work as intended; review and fix it before relying on it. Any claims below that it works or its tests pass may be outdated.
<!-- campaign-validation-warning:end -->

# Handball Live Score Center with Sportmicro API

Open-source handball live score center powered by the [Sportmicro API](https://sportmicro.com). Explore Handball data through a practical developer-focused example.

## Project Overview
This project demonstrates how developers can use Sportmicro sports data in real applications, featuring a clean and responsive interface.

## Features
- Fetch data from Sportmicro
- Responsive developer-friendly interface
- Filtering and search where applicable
- Loading states
- Empty states
- API error handling
- Environment-based configuration
- Reusable data access layer
- Live event updates
- Event status and scores

## Prerequisites
- Node.js (>= 14.x)
- NPM or Yarn

## Installation
1. Clone this repository:
   ```shell
   git clone https://github.com/<publisher>/handball-live-score-sportmicro-center.git
   cd handball-live-score-sportmicro-center
   ```
2. Install dependencies:
   ```shell
   npm install
   ```

## Environment Variables
Copy the `.env.example` to `.env` and add your Sportmicro API key:
```
SPORTMICRO_API_KEY=your_sportmicro_api_key_here
```

## Running the Project
- To start the development server:
   ```shell
   npm run dev
   ```

- To build the project:
   ```shell
   npm run build
   ```

- To start the production server:
   ```shell
   npm start
   ```

## Project Structure
```
├── src
│   ├── api
│   ├── pages
│   ├── styles
│   └── types
├── .env.example
├── .gitignore
├── LICENSE
├── package.json
└── README.md
```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request.

## License
This project is licensed under the MIT License.
