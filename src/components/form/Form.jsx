export default function Form({route}) {
    return (
        <form method="POST" action={`${import.meta.env.VITE_BACKEND}/${route}`}>
            <div>
                <label className="username">Username</label>
                <input type="text" name="username" id="username"/>
            </div>
            <div>
                <label className="password">Password</label>
                <input type="text" name="password" id="password"/>
            </div>
            <button type="submit">Log In</button>
        </form>
    )
}