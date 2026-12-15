ux

# ia and ixd



# visual design

`web/design/circular.css`



# text and labels

use sentence case everywhere.

# icons

use mdi from iconify.



# impl archi

single user, multi machine, local first

use only websocket everywhere. machines. backends. clients. browsers.

on websocket, there are request, response, and broadcast.

all requests should have response. request takes an id. when you perform action on web, it returns a promise, which will be resolved when a response of such id arrives or rejected when timeout.

responses are often nil and state changes are later broadcasted.

when a client needs some information, it subscribes (and unsub on cleanup). for example, a web client may subscribe a specific thread currently opened.

machines are synced and subscribe everything. when they first connect or reconnect, they perform full sync that merges all data and overwrite by updated at, regardless of conflicts.

proxy is a special action that takes machine id and action payload.


