import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "../App";
import Header from "../components/header/Header";
import { BrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import Home from "../pages/home/Home";
import LogIn from "../pages/log-in/LogIn";
import SignUp from "../pages/sign-up/SignUp";

describe("Header component", () => {
  it("renders navigation links", () => {
    const { container } = render(<App></App>, {wrapper: BrowserRouter});
    expect(container).toMatchSnapshot();
  });
  it("renders the correct component when clicked on its respective link", async () => {
    const user =  userEvent.setup();
    render(<Header></Header>, {wrapper: BrowserRouter});
    const homeButton = screen.getByRole("link", {name: "home"});
    const logInButton = screen.getByRole("link", {name: "log in"});
    const signUpButton = screen.getByRole("link", {name: "sign up"});
    await user.click(homeButton);
    await user.click(logInButton);
    await user.click(signUpButton);
    expect(render(<Home></Home>));
    expect(render(<LogIn></LogIn>));
    expect(render(<SignUp></SignUp>))
  });
});

describe("Home page", () => {
  it("each card matches with data fetched", async () => {
    render(<Home></Home>);
    screen.debug();
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND}/posts`);
      const posts = await response.json();
      posts.forEach((post) => {
        expect(screen.getByRole("heading", {name: post.title}).textContent).toMatch(post.title);
        expect(screen.getByRole("heading", {name: new Date(post.createdAt).toLocaleDateString()}).textContent).toMatch(new Date(post.createdAt).toLocaleDateString());
        post.tags.forEach((tag) => {  
          expect(screen.getByText(tag).textContent).toMatch(tag);
        });
        expect(parseInt(screen.getByRole("heading", {name: post.likes}).textContent)).toEqual(post.likes);
        expect(parseInt(screen.getByRole("heading", {name: post.comments}).textContent)).toEqual(post.comments);
      });
    } catch (e) {
      console.error(e);
    }
  });

  it("renders the correct article when clicked", async () => {
    // render(<Home></Home>);
    // try {
    //   const response = (
    //     await Promise.all([
    //       fetch(`${import.meta.env.VITE_BACKEND}/posts/${params.id}`),
    //       fetch(
    //         `${import.meta.env.VITE_BACKEND}/posts/${params.id}/comments`
    //       ),
    //     ])
    //   ).map((response) => response.json());
    //   const [postResponse, commentResponse] = await Promise.all(response);
    // } catch (e) {
    //   console.error(e);
    // }
  })
})