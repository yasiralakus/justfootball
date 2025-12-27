import { Link } from "react-router-dom";
import { supabase } from "../App";

export default function Register() {

	async function handleSignup(e) {
		e.preventDefault();
		const formData = new FormData(e.target);
		const formObj = Object.fromEntries(formData)
		console.log(formObj)
		
		let { data: newID, error } = await supabase.auth.signUp({
			email: formObj.email,
			password: formObj.password
		})

		if(!error) {
			
			const { data, error } = await supabase
				.from('users')
				.insert([
					{ 	
						id: newID.user.id,
						name: formObj.name,
						surname: formObj.surname,
						username: formObj.username,
						email: formObj.email
					},
				])
				.select()
				console.log(error)

		}


	}

	return (
		<div className="auth-page">
			<h3>Kayıt Ol</h3>
			<form onSubmit={handleSignup}>
				<input type="text" name="name" placeholder="İsim giriniz..." required/>
				<input type="text" name="surname" placeholder="Soyisim giriniz..." required/>
				<input type="text" name="username" placeholder="Kullanıcı adı giriniz..." required/>
				<input type="email"  placeholder="Mail adresi giriniz..." name="email" id="" required/>
				<input type="password" name="password" id="" placeholder="Şifre giriniz..." required/>
				<span><input type="checkbox" name="checked" id="" required/> <Link>Gizlilik politikasını</Link>okudum. Kabul ediyorum.</span>
				
				<button>Giriş Yap</button>
			</form>
			<p>Zaten bir hesabın varsa <Link to={'/login'}>giriş yap</Link>.</p>
		</div>
	)
}