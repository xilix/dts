This is to simulate what it would do a DB. You pretty much can ignore this folder.
Here also it simulate the increment on progress, but I'm assuming that this
would be happening in a background process outside of this application so
nonthless is not so relevant.

It imports 3 methods:

- *listSongs:* it list the songs
- *listInvoices:* It listes the invoices. Given a songId it will return just the invoces for this song
- *issueInvoice:* it will issue and invoce for a given songId. It will return the updated song

The db will be automatically initalized in memory and populated with random fake date using faker-js
