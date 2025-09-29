FROM node:22

EXPOSE 80

COPY . /opt/server

RUN cd /opt/server && npm install

CMD node /opt/server/src/index.js
