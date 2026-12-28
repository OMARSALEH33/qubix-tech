import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { HomeComponent } from './features/home/home.component';
import { PrivacyComponent } from './features/privacy/privacy.component';
import { NotFoundComponent } from './features/not-found/not-found.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        component: HomeComponent,
        title: 'كيوبيكس تك | Qubix Tech — أنظمة إدارة وتطبيقات موبايل للشركات'
      },
      {
        path: 'privacy',
        component: PrivacyComponent,
        title: 'سياسة الخصوصية | كيوبيكس تك — Qubix Tech'
      },
      {
        path: '**',
        component: NotFoundComponent,
        title: '404 — الصفحة غير موجودة | كيوبيكس تك'
      }
    ]
  }
];
