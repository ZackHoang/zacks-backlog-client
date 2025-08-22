import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header>
            <h1>zacks-backlog</h1>
            <div>
                <Link to={"/"}>home</Link>
                <Link to={"/log-in"}>log in</Link>
                <Link to={"/sign-up"}>sign up</Link>
            </div>
        </header>
    )
}
