import express from "express";
import session from "express-session";
import path from "path";
import { fileURLToPath } from "url";
import usersRoutes from "./routes/users.js";
import loginRoutes from "./routes/login.js";
import followRoutes from "./routes/follow.js";
import feedRoutes from "./routes/feed.js";
import contentsRoutes from "./routes/contents.js";
import profileRoutes from "./routes/profile.js";

const app = express();

// get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(express.json());

// session management
app.use(
  session({
    secret: "ecoLivingSecretKey",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  })
);

// serve static files from public folder
app.use(express.static(path.join(__dirname, "../frontend")));


// api routes

app.use("/M01036513/users", usersRoutes);
app.use("/M01036513/login", loginRoutes);
app.use("/M01036513/follow", followRoutes);
app.use("/M01036513/feed", feedRoutes);
app.use("/M01036513/contents", contentsRoutes);
app.use("/M01036513/profile", profileRoutes);


// start server
app.listen(port, () => console.log(`ecoLiving server running on port ${port}`));
