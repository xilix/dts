# Introduction #

This project is a monorepo that sets a frontend and a backend.
The aim is to create a docker image with the server and the frontend runing in the same end point.

First you will need to install the dependnecies by running

```
npm run install
```

then build the frontend and the backend and the images by running

```
npm run build
```

this will create a image with the tag taskslist. You can run a container from this image with

```
npm run start
```

this will start the server at

```
http://localhost:8080
```

accesing this endpoint with the browser will show the frontend static files interacting with the backend which will also be running with an api endpoint at http://localhost:8080/api
there is also a postmab collection at `apps/backend/dts.postman_collection.json`

# Backend #
The backend can be found at `apps/backend`. Is a simple express.js app wirten with typescript. It uses a sqlite as a data base but this is running in memory. It shouldn have been in a dedicated pod instead but this is a small increment as to do so, it will require only to modify the line that is starting sqlite from memory and connect instead with the external sever. Also it might provide a useful mode for test e2e the api.

You can also run locally the backend server by running `npm run start` at `apps/backend`. This will start the backend at http://localhost:8080

The backend has protection in place against XSS, sqliInjection and DDoS atacks

# Frontend #
The frontend is a simple react app. It can be found at `apps/frontend`. It uses a component library at `packages/components` which is a storybook package. 

You can also run locally the frontend dev server by running `npm run dev` at `apps/frontend`. You will need to have running the backend at localhost port 8080. See *Baceknd*.

Also you can inspect the storybook by running `npm run storybook` at `packages/components`

# Imrpovments #
I could have set this system to run inside minikube but perhaps it would have been too much. To create the image is a good starting point. This image later can be pushed to a private docker repo in a CI/CD pipeine and from there it could be used in a kubernetes deployable.

The process to copy all the dependencies to generate the docker image is bit clunky. It can be better improve so the backend can fully use the monorepo workspace dependencies.

There is a bug in the remove icon in the frontend. The task is actually removed but the table is not refreshed. Refreshing the browser will update the table to the new state.

I should have add more tests. The api it has a good e2e test coverage but the frontend I have rushed it. However in that situation I would have also prioratized the backend coverage as in my opinion, is a more critical system.
