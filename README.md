# bloglist-app

- compose dev has 3 frontends: run as:
- docker compose -f docker-compose.dev.yml --profile redux up --build
- docker compose -f docker-compose.dev.yml --profile rquery up --build
- docker compose -f docker-compose.dev.yml --profile part5 up --build

copy .env.example to build redux as default with:
docker compose -f docker-compose.dev.yml up --build

production compose builds with redux version
