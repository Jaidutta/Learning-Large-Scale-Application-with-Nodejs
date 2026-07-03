/*
* An enum is a special type that represents a group of constants (unchangeable variables).
A ticket can have many states
ticket["initialised", "inProgress", "completed", "closed"]
*/
enum TicketStatus {
  INITIALISED, // mapped to 0
  IN_PROGRESS,  // mapped to 1
  COMPLETED,  // mapped to 2
  CLOSED  // mapped to 3
}
console.log(TicketStatus.INITIALISED); // 0

enum TicketStatus1 {
  INITIALISED = "initialised", 
  IN_PROGRESS = "inProgress",
  COMPLETED = "completed",
  CLOSED  = "closeed"
}

console.log(TicketStatus1.INITIALISED); // "initialised"

const ticket = {
  id: 1,
  price: 100,
  title: "New Ticket",
  status: TicketStatus.INITIALISED
}


enum StatusCodes {
    NotFound = 404,
    Success = 200,
    Accepted = 202,
    Created = 201,
    BadRequest = 400
}

const response = {
    url: "www.something.com",
    type: "GET",
    data: "some string",
    status: StatusCodes.Success
};