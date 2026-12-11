# Bruno YAML API test collection

Open the `bruno` folder as a collection in Bruno. The collection uses OpenCollection YAML (`opencollection.yml` and `.yml` request files). Select the `local` environment, then start the NestJS API with `npm run start:dev` before sending requests.

The local environment targets `http://localhost:6767`, matching `src/main.ts`. Requests are organized by the `equipments`, `menus`, and `bookings` modules. Each request includes Bruno test assertions for its expected status and response.

For each module, send the `Create valid record` request before its `Update created record` and `Delete created record` requests. The create request stores the returned ID in a runtime variable for the following requests.
