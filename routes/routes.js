/* @reference https://peterbanigo.com/a-basic-crud-mvc-app-with-node-express-js-mongo-db-and-ejs/  
routes file structure was adapted from this blogpost
*/

const express = require("express");
const route = express.Router();
const Play = require("../models/play");

// adapted from code provided by lecturer
// @reference https://moodle2025.ncirl.ie/mod/resource/view.php?id=34100
route.get("/", (request, response) => {
  response.render("index", { pageTitle: "Home" });
});

route.get("/chart", (request, response) => {
  response.render("chart", { pageTitle: "Charts" });
});

route.get("/add-form", (request, response) => {
  response.render("add_form", { pageTitle: "Add form" });
});

/* CRUD route */
//create
route.post("/submit", async (request, response) => {
  try {
    //get form values
    const creator_roles = request.body.creatorRole;
    const creator_names = request.body.creatorName;
    const creatorsInput = [];

    // push form value arrays as key value pairs
    for (let i = 0; i < creator_roles.length; i++) {
      creatorsInput.push({
        creatorRole: creator_roles[i],
        creatorName: creator_names[i],
      });
    }
    // create object
    const p = new Play({
      name: request.body.name,
      format: request.body.format,
      year: request.body.year,
      rating: request.body.rating,
      cast: request.body.cast,
      creators: creatorsInput, //pass created array
    });
    // save
    await p.save();
    console.log(p);
    // go back current page
    response.redirect("/add-form");
  } catch (error) {
    console.log(error);
  }
});

//read
route.get("/plays", async (request, response) => {
  // search functionality
  /* this code block is derived from youtube tutorial titled 'Advanced Filtering, Sorting & Pagination in Node.js with Mongoose and Express'
@reference https://youtu.be/lZGSEZml6iM?si=IhGg7f-zq-fhswgy&t=1950 (youtube video)
@reference https://github.com/abelgideon/car-backend/blob/main/controllers/cars.js (source code) 
I took the concept of making and finding a queryObject, as well as the regex and the option for case insensitivity 
and adapted it to my fields*/
  try {
    const { name, format, year, rating, cast, creatorName } = request.query;
    const queryObject = {};
    if (name) {
      queryObject.name = { $regex: name, $options: "i" };
    }
    if (format) {
      queryObject.format = format;
    }
    if (year) {
      queryObject.year = Number(year);
    }
    if (rating) {
      queryObject.rating = Number(rating);
    }
    if (cast) {
      queryObject.cast = { $regex: cast, $options: "i" };
    }
    // for creator, only search names
    if (creatorName) {
      queryObject["creators.creatorName"] = {
        $regex: creatorName,
        $options: "i",
      };
    }
    const plays = await Play.find(queryObject);
    response.render("plays", { plays, pageTitle: "Plays" });
  } catch (err) {
    console.error(err);
  }
});

//read - view details
route.get("/plays/:id", async (request, response) => {
  try {
    const play = await Play.findById(request.params.id);
    response.render("play", { play, pageTitle: "Details" });
  } catch (error) {
    console.log(error);
    response.status(400).send("Error reading plays");
  }
});

//delete
route.post("/plays/:id/delete", async (request, response) => {
  try {
    await Play.findByIdAndDelete(request.params.id);
    response.redirect("/plays");
  } catch (error) {
    console.log(error);
    response.status(400).send("Error deleting play");
  }
});

//go to update form
route.get("/plays/:id/update-form", async (request, response) => {
  try {
    const play = await Play.findById(request.params.id);
    response.render("update_form", { play, pageTitle: "Update" });
  } catch (error) {
    console.log(error);
    response.status(400).send("Error loading form");
  }
});

//update button
route.post("/plays/:id/update", async (request, response) => {
  try {
    const creator_roles = request.body.creatorRole;
    const creator_names = request.body.creatorName;
    const creatorsInput = [];
    for (let i = 0; i < creator_roles.length; i++) {
      creatorsInput.push({
        creatorRole: creator_roles[i],
        creatorName: creator_names[i],
      });
    }

    await Play.findByIdAndUpdate(request.params.id, {
      name: request.body.name,
      format: request.body.format,
      year: request.body.year,
      rating: request.body.rating,
      cast: request.body.cast,
      creators: creatorsInput,
    });
    response.redirect(`/plays/${request.params.id}`), console.log("Updated");
  } catch (error) {
    console.log(error);
    response.status(400).send("Error updating");
  }
});



// pre-aggregate data for charts with api different endpoints
route.get("/api/stats/year", async (request, response) => {
  try {
    const data = await Play.aggregate([
      { $group: { _id: "$year", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    response.json({
      years: data.map((d) => d._id),
      counts: data.map((d) => d.count),
    });
  } catch (err) {
    console.log(err);
    response.status(500).json({ error: "Failed" });
  }
});
route.get("/api/stats/format", async (request, response) => {
  try {
    const data = await Play.aggregate([
      { $group: { _id: "$format", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    response.json({
      labels: data.map((d) => d._id),
      counts: data.map((d) => d.count),
    });
  } catch (err) {
    console.log(err);
    response.status(500).json({ error: "Failed" });
  }
});

route.get("/api/stats/actors", async (request, response) => {
  try {
    const data = await Play.aggregate([
      { $unwind: "$cast" },
      { $group: { _id: "$cast", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    response.json({
      actors: data.map((d) => d._id),
      counts: data.map((d) => d.count),
    });
  } catch (err) {
    console.log(err);
    response.status(500).json({ error: "Failed" });
  }
});

route.get("/api/stats/writers", async (request, response) => {
  try {
    const data = await Play.aggregate([
      { $unwind: "$creators" },
      { $match: { "creators.creatorRole": "writer" } },
      { $group: { _id: "$creators.creatorName", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    response.json({
      writers: data.map(d => d._id),
      counts: data.map(d => d.count)
    });
  } catch (err) {
    console.log(err);
    response.status(500).json({ error: "Failed" });
  }
});

route.get("/api/stats/directors", async (request, response) => {
  try {
    const data = await Play.aggregate([
      { $unwind: "$creators" },
      { $match: { "creators.creatorRole": "director" } },
      { $group: { _id: "$creators.creatorName", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    response.json({
      directors: data.map(d => d._id),
      counts: data.map(d => d.count)
    });
  } catch (err) {
    console.log(err);
    response.status(500).json({ error: "Failed" });
  }
});

route.get("/api/stats/composers", async (request, response) => {
  try {
    const data = await Play.aggregate([
      { $unwind: "$creators" },
      { $match: { "creators.creatorRole": "composer" } },
      { $group: { _id: "$creators.creatorName", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    response.json({
      composers: data.map(d => d._id),
      counts: data.map(d => d.count)
    });
  } catch (err) {
    console.log(err);
    response.status(500).json({ error: "Failed" });
  }
});


//error page last
route.use((request, response) => {
  response.status(404).render("404", { pageTitle: "Error" });
});
// export routes for app.js
module.exports = route;
