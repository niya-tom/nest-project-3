import { Routes } from "@angular/router";
import { Home } from "./Pages/home/home";
import { Card } from "./Pages/card/card";
import { Contact } from "./Pages/contact/contact";
import { Cloud } from "./Pages/card/cloud/cloud";
import { Cyber } from "./Pages/card/cyber/cyber";
import { Data } from "./Pages/card/data/data";
import { Devops } from "./Pages/card/devops/devops";
import { Aerospace } from "./Pages/card/aerospace/aerospace";
import { Banking } from "./Pages/card/banking/banking";
export const routes: Routes = [
   
   {path:'',component:Home},
    {path:'home',component:Home},
    {path:'card',component:Card},
    {path:'contact',component:Contact},
    {path:'card/cloud',component:Cloud},
    {path:'card/cyber',component:Cyber},
    {path:'card/data',component:Data},
    {path:'card/devops',component:Devops},
    {path:'card/aerospace',component:Aerospace},
    {path:'card/banking',component:Banking},
];
