FROM node:22

EXPOSE 8080

COPY ./artifcat /opt/artifcat

RUN cd /opt/artifcat && npm install

CMD node /opt/artifcat/index.js
