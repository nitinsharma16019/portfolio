import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Skills } from './pages/skills/skills';
import { Projects } from './pages/projects/projects';
import { Blogs } from './pages/blogs/blogs';
import { BlogDetail } from './pages/blog-detail/blog-detail';
import { Contact } from './pages/contact/contact';
import { Experience } from './pages/experience/experience';
import { PageNotFound } from './pages/page-not-found/page-not-found';

const routes: Routes = [
  {path:'',component:Home},
  {path:'skills',component:Skills},
  {path:'projects',component:Projects},
  {path:'blogs',component:Blogs},
  {path:'blog-detail/:id',component:BlogDetail},
  {path:'contact',component:Contact},
  {path:'experience',component:Experience},
  {path:'**',component:PageNotFound}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
