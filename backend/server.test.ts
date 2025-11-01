import express from "express";
import { datas } from "./data";
import type { User } from "./data";

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.get("/", function (req, res) {
  res.redirect("/api/auth");
});

app.get("/api/auth", (req, res) => {
  try {
    res.setHeader("Content-Type", "application/json");
    res.send(JSON.stringify({ message: "All data", datas }));
    // res.json({ message: "All data", datas });
    console.log(datas);
  } catch (error) {
    console.error("Something is wrong for fetching data. ", error);
  }
});

app.post("/api/auth", (req, res) => {
  try {
    const newUser: User = req.body;
    datas.push(newUser);
    console.log("Post successful", datas);
    res.status(201).json({ message: "Created new data", datas });
  } catch (error) {
    console.error("Something is wrong for posting data.", error);
  }
});

app.put("/api/auth/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    const updatedUser = req.body;

    const updatedData = datas.map((data) => {
      return data.id === id ? { ...data, ...updatedUser } : data;
    });

    const index = datas.findIndex((data) => data.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Data not found" });
    }

    datas[index] = { ...datas[index], ...updatedUser };

    console.log("Update successful ", datas);
    res.status(200).json({ message: "Update successfully", datas });
  } catch (error) {
    console.error("Something is wrong for updating data. ", error);
  }
});

app.delete("/api/auth/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    const deletedData = datas.filter((data) => {
      return data.id !== id;
    });

    const index = datas.findIndex((data) => data.id === id);
    if (index === -1) {
      return res.status(404).json({ message: "Data not found" });
    }
    datas.splice(index, 1);

    console.log("Delete successful", datas);
    res.status(200).json({ message: "Delete successfully", datas });
  } catch (error) {
    console.error("Something is wrong for deleting data. ", error);
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
