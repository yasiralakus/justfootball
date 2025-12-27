import { Link, useLoaderData } from "react-router-dom"
import { supabase } from "../App";
import { useEffect } from "react";

export async function topicLoader({ params }) {

	let { data: topics, error } = await supabase
		.from('topics')
		.select('*')
		.eq('id', params.id)
		
	let { data: posts } = await supabase
		.from('posts')
		.select('*')
		.eq('topic_id', params.id)

let { data: users } = await supabase
		.from('users')
		.select('*')
		.in('id', posts && posts.map(x => x.user_id))


	return [topics[0],posts, users]
}

export default function Topic() {
	const [topicData, postsData, users] = useLoaderData();

	console.log(users)

	return (
		<>
			<div className="topic-page">

				<div className="topic-header">
					<h3>{topicData.topic_name}</h3>
				</div>

				{
					postsData?.map(x => (
						<div className="post-box">
							<p>{x.text}</p>
							<div className="who-shared">
								<Link>
									{users?.find(y => y.id === x.user_id)?.username}
								</Link>
								<span>{new Date(x.created_at).toLocaleDateString("tr-TR")}</span>
							</div>
						</div>
					))
				}
			
			</div>
		</>
	)
}