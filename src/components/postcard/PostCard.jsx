import { AiFillLike } from "react-icons/ai";
import { FaComment } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function PostCard({id, title, date, tags, likes, comments}) {
    const tagsObjArr = []
    for (let i = 0; i < tags.length; i++) {
        tagsObjArr.push({
            id: crypto.randomUUID(),
            name: tags[i]
        });
    }
    return (
        <article>   
            <h2>{title}</h2>
            <h2>{date}</h2>
            <div>
                {tagsObjArr.map((tag) => {
                    return <p key={tag.id}>{tag.name}</p>
                })}
            </div>
            <div>
                <div>
                    <AiFillLike></AiFillLike>
                    <h3>{likes}</h3>
                </div>
                <div>
                    <FaComment></FaComment>
                    <h3>{comments}</h3>
                </div>
            </div>
            <Link to={`post/${id}`}>Read</Link>
        </article>
    )
}