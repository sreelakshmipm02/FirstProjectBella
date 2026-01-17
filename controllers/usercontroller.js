import {createUser} from "../services/userServices.js";
export const signupUser = async (req, res) => {
  try {
    await createUser(req.body);
    res.redirect("/login");
  } catch (error) {
    res.render("user/signup", { error: error.message });
  }
};
export const signupPage = (req, res) => {
  res.render("user/signup",{ error: null });
};
