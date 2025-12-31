import React, { useEffect, useState } from "react";
import Hero from "./Component/hero.jsx";
import Create from "./Component/Create.jsx";
import Blur from "./Component/Blur.jsx";
import Nav from "./Component/Nav.jsx";
import Library from "./Component/Library.jsx";

const App = () => {

  const [showCreate, setShowCreate] = useState(false);
  // 🔥 DATA YAHIN SAFE HOGA
  const [tasks, setTasks] = useState([]);
  const [active, setActive] = useState("hero");
  const del = (index) => {

    const copy = [...tasks];
    copy.splice(index, 1);
    setTasks(copy);

  }

  return (
    <>

      <div className="h-screen w-screen bg-black   relative overflow-hidden ">
        <div className="h-full w-full relative   bg-amber-50 bg-[url('/noise.svg')] lg:rounded-3xl  flex items-center justify-center overflow-hidden ">
          <Blur />
          <Nav
            openCreate={() => setActive("create")}
            goBack={() => setActive("hero")}
            openProfile={() => setActive("profile")}
          />

          <div className="  h-full  w-full  absolute     inset-0 z-10">
            <div
              className={`h-full ${active === "hero" ? "block" : "hidden"
                }`}
            >
              <Hero openCreate={() => setActive("create")} />
            </div>

            <div className={active === "create" ? "h-full block" : "hidden"}>
              <Create
                sendData={(task) =>
                  setTasks((prev) => [...prev, task])
                }
                goBack={() => setActive("hero")}
              />
            </div>

            <div className={active === "profile" ? " block" : "hidden"}>
              <Library data={tasks} del={del} />
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default App;
