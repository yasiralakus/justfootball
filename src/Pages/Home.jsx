import { Link } from "react-router-dom";

export default function Home() {


	return (
		<>
			<div className="home-posts-area">
				<div className="post-box">
					<Link>Lorem ipsum dolor sit amet.</Link>
					<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora dignissimos corrupti fuga tempore assumenda explicabo? Voluptatem quam sint perspiciatis eveniet tempore, quaerat numquam cupiditate!</p>
					<div className="who-shared">
						<Link>yasiralakus</Link>
						<span>12.03.2029</span>
					</div>
				</div>
				<div className="post-box">
					<Link>Derbi öncesi teknik direktör açıklaması</Link>
					<p>Takımın son durumu hakkında yapılan açıklamalar taraftarları ikiye böldü. Maç öncesi atmosfer giderek geriliyor.</p>
					<div className="who-shared">
						<Link>falanfilan</Link>
						<span>08.01.2026</span>
					</div>
				</div>

				<div className="post-box">
					<Link>Genç yıldızdan Avrupa sinyali</Link>
					<p>Son haftalardaki performansıyla dikkat çeken futbolcu, büyük kulüplerin radarına girmeyi başardı.</p>
					<div className="who-shared">
						<Link>internazionale</Link>
						<span>12.01.2026</span>
					</div>
				</div>

				<div className="post-box">
					<Link>Hakem kararları yeniden tartışılıyor</Link>
					<p>Maçın ardından verilen kararlar futbol kamuoyunda geniş yankı uyandırdı ve sosyal medyada gündem oldu.</p>
					<div className="who-shared">
						<Link>fc_barca</Link>
						<span>19.01.2026</span>
					</div>
				</div>

				<div className="post-box">
					<Link>Transfer döneminde sürpriz hamle</Link>
					<p>Kulübün yaptığı son dakika transferi taraftarları heyecanlandırırken rakiplerde şaşkınlık yarattı.</p>
					<div className="who-shared">
						<Link>yasiralakus</Link>
						<span>25.01.2026</span>
					</div>
				</div>

				<div className="post-box">
					<Link>Şampiyonluk yarışında kritik hafta</Link>
					<p>Ligde zirveyi yakından ilgilendiren karşılaşmalar öncesi puan hesapları yeniden yapılmaya başlandı.</p>
					<div className="who-shared">
						<Link>yasiralakus</Link>
						<span>02.02.2026</span>
					</div>
				</div>

				<div className="post-box">
					<Link>Taraftarlardan yönetime sert tepki</Link>
					<p>Alınan kötü sonuçların ardından tribünlerde ve sosyal medyada yönetim eleştirileri arttı.</p>
					<div className="who-shared">
						<Link>yasiralakus</Link>
						<span>06.02.2026</span>
					</div>
				</div>
			</div>
		</>
	)
}