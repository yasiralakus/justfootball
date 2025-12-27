import { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient('https://cqzfvivgauuqzrtudvpk.supabase.co', 'sb_publishable_tI9ufa_MHlQLhfWznnz9TA_PMveBrYF')

export default function App() {
    const [scrollPosition, setScrollPosition] = useState(0);
    const [topicsData, setTopicsData] = useState(null);
    const [user, setUser] = useState(null);

    useEffect(() => {
    function findScrollPosition() {
        setScrollPosition(window.scrollY);
    }
        window.addEventListener("scroll", findScrollPosition);
        return () => {
            window.removeEventListener("scroll", findScrollPosition);
        };
    }, []);

    function scrollToTop() {
        window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

    useEffect(() => {
        async function fetchUser() {
            
            const { data: { user } } = await supabase.auth.getUser()
            
            let { data: users, error } = await supabase
                .from('users')
                .select('*')
                .eq('id',user.id)
            
                if(!error) {
                    setUser(users[0])
                }
        }
        fetchUser();
    }, [])

    useEffect(() => {
        async function fetchTopics() {
            
            let { data: topics, error } = await supabase
            .from('topics')
            .select('*')
            setTopicsData(topics)
        }
        fetchTopics();
    }, [])

    async function handleLogout(e) {
        e.preventDefault();
        let { error } = await supabase.auth.signOut()
        setUser(null)
    }

  return (
    <>
        <header className="header">
            <div className="container">
                <Link className="logo">
                    <img src="../assets/images/logo.png" alt="" />
                </Link>
                {
                    scrollPosition > 200 && <button onClick={scrollToTop} className="scroll-to-top"><i className="fa-solid fa-arrow-up"></i>
                </button>
                }

                <div className="login-area">
                    {
                        user === null ? 
                        <>
                            <Link to={'/login'}>giriş yap</Link>
                            <Link to={'/register'}>kayıt ol</Link>
                        </>
                        :
                        <p>Merhaba {user?.name}, <span onClick={handleLogout}>çıkış yap</span></p>
                    }
                </div>
            </div>
        </header>

        <main className="main">
            <div className="container">
                <div className="main-left">
                    {
                        topicsData?.map(x => (
                            <Link key={x.id} to={`/topics/${x.id}`}>{x.topic_name}</Link>
                        ))
                    }
                </div>
                <div className="main-right">

                    <Outlet context={[user, setUser]}/>
                </div>
            </div>
        </main>
    </>
  )
}   