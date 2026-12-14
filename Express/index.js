import express from "express";
import "dotenv/config"
import logger from "./logger.js";
import morgan from "morgan";

class user {
  //this act as function which take and return paramerters 
  constructor (username, password, email) {
    this.username = username;
    this.password = password;
    this.email = email;
  }

  //these are just like prototypes 
 static passwordenc() {
    return `${this.password}abc`
  }

  changeuser(){
    return `${this.username.toUpperCase()}`
  }
}

class teacher extends user{
  constructor(username, email,password, course, address){
    super(username, email, password)
    this.course = course;
    this.address = address;
  }

  addcourse(){
    console.log(`course added by ${this.username}`)
  }
}

//here we make the object with new keyword
const farman = new teacher("farman", "mango@mail.com", "123", "asda", "asdsd")
const zaid = new user("zaid", "zaid@email.com", "123")
console.log(farman)
console.log(farman.username)
console.log(farman.changeuser())
console.log(farman.addcourse())
console.log(zaid);
console.log(zaid.email);
console.log(zaid.passwordenc())
console.log(zaid.changeuser())


