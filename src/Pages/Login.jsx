import { Link, useNavigate, useOutletContext } from "react-router-dom";
import { supabase } from "../App";

export default function Login() {

	const [user, setUser] = useOutletContext();
	const navigate = useNavigate();

	async function handleLogin(e) {

		e.preventDefault();
		const formData = new FormData(e.target);
		const formObj = Object.fromEntries(formData)
		
		let { data, error } = await supabase.auth.signInWithPassword({
			email: formObj.email,
			password: formObj.password
		})

		if(!error) {
			let { data: users, error } = await supabase
                .from('users')
                .select('*')
                .eq('id',data.user.id)
            
			setUser(users[0])
			navigate('/')
		}
		
	}

	return (
		<div className="auth-page">
			<h3>Giriş Yap</h3>
			<form onSubmit={handleLogin}>
				<input type="email" placeholder="Mail adresi giriniz..." name="email" required id="" />
				<input type="password" name="password" id="" required placeholder="Şifre giriniz..."/>
				<button>Giriş Yap</button>
			</form>
			<p>Henüz bir hesabın yoksa <Link to={'/register'}>kayıt ol</Link>.</p>
		</div>
	)
}