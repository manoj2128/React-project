import { Navigate, Route, Routes } from "react-router-dom";
import Home from "../Home";
import About from "../About";
import Login from "../Pract";
import Page from "../Page-Not-Found";
import Navbar from '../Navbar';
import Head from "../Head";
import Authgraurd from "../AuthguardFolder/AuthGourd";
import LoginAuthgourd from "../AuthguardFolder/loginAuth";
import Count from "../Count";
import Parent from "../Parent";
import Child from "../Child";
import LifeCycle from "../LifeCycle";
import MyHooks from "../MyHooks";
import Api from "../Api";

function RouterMy() {
    return (
        <>
            <Routes>
                <Route element={<Authgraurd></Authgraurd>}>

                    <Route path="/" element={<Navbar></Navbar>}>
                        <Route index element={<Navigate to='/home' />}></Route>
                        <Route path="/Count" element={<Count></Count>}></Route>
                        <Route path="/Class" element={<LifeCycle></LifeCycle>}></Route>
                        <Route path="/myhooks" element={<MyHooks></MyHooks>}></Route>

                        
                        <Route path="/Parent" element={<Parent></Parent>}>
                        {/* <Route path="/Child" element={<Child></Child>}></Route> */}
                                </Route>

                        <Route path="/work" element={<Head></Head>}></Route>
                        <Route path="/home" element={<Home></Home>}></Route>
                        <Route path="/about" element={<About></About>}></Route>
                        <Route path="/Api" element={<Api></Api>}></Route>

                    </Route>
                </Route>
                <Route element={<LoginAuthgourd></LoginAuthgourd>}>
                    <Route path="/login" element={<Login></Login>}></Route>
                </Route>
                <Route path="*" element={<Page></Page>}></Route>
            </Routes >
        </>
    )
}
export default RouterMy