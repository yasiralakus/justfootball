import { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";

export default function App() {
    const [scrollPosition, setScrollPosition] = useState(0);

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
            </div>
        </header>

        <main className="main">
            <div className="container">
                <div className="main-left">
                    {/* <h3>Gündem</h3> */}
                    <Link>Lorem ipsum dolor sit.</Link>
                    <Link>Lorem ipsum dolor sit amet consectetur.</Link>
                    <Link>Deneme</Link>
                    <Link>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, tempore autem!</Link>
                    <Link>Deneme</Link>
                    <Link>Lorem ipsum dolor sit amet consectetur adipisicing.</Link>
                    <Link>Deneme</Link>
                    <Link>Deneme</Link>
                    <Link>Deneme</Link>
                    <Link>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum nihil fugit quo?</Link>
                    <Link>Deneme</Link>
                    <Link>Deneme</Link>
                    <Link>Deneme</Link>


                </div>
                <div className="main-right">
                    <Outlet />
                </div>
            </div>
        </main>
    </>
  )
}   