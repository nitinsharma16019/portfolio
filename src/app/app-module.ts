import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { Home } from './pages/home/home';
import { Skills } from './pages/skills/skills';
import { Projects } from './pages/projects/projects';
import { Blogs } from './pages/blogs/blogs';
import { BlogDetail } from './pages/blog-detail/blog-detail';
import { Contact } from './pages/contact/contact';
import { Experience } from './pages/experience/experience';
import { PageNotFound } from './pages/page-not-found/page-not-found';

@NgModule({
  declarations: [
    App,
    Header,
    Footer,
    Home,
    Skills,
    Projects,
    Blogs,
    BlogDetail,
    Contact,
    Experience,
    PageNotFound
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
