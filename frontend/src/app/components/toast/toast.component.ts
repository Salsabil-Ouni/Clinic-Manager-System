// toast component - displays notification popups in the bottom right of the screen
// uses the ToastService to retrieve and display messages
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, Toast } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styles: `
    .toast-stack {
      position: fixed; bottom: 1.5rem; right: 1.5rem;
      z-index: 9999; display: flex; flex-direction: column; gap: .6rem;
      min-width: 300px; max-width: 380px;
    }
    .toast-item {
      background: #1e293b; color: #f1f5f9;
      border-radius: 10px; padding: .85rem 1rem;
      display: flex; align-items: flex-start; gap: .75rem;
      box-shadow: 0 8px 24px rgba(0,0,0,.2);
      animation: slideUp .25s ease;
    }
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .toast-icon {
      width: 30px; height: 30px; border-radius: 8px; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center; font-size: .95rem;
    }
    .t-success .toast-icon { background: rgba(16,185,129,.2); color: #34d399; }
    .t-danger  .toast-icon { background: rgba(239,68,68,.2);  color: #f87171; }
    .t-warning .toast-icon { background: rgba(245,158,11,.2); color: #fbbf24; }
    .t-info    .toast-icon { background: rgba(59,130,246,.2); color: #60a5fa; }
    .toast-msg { flex: 1; font-size: .875rem; line-height: 1.4; padding-top: .35rem; }
    .toast-close {
      background: none; border: none; color: #64748b; cursor: pointer;
      font-size: 1rem; padding: 0; line-height: 1; margin-top: .2rem;
      &:hover { color: #f1f5f9; }
    }
  `
})
export class ToastComponent {
  // observable to retrieve toasts from the service
  toasts$ = this.svc.toasts$;
  constructor(public svc: ToastService) {}
  
  // function to manually remove a toast
  dismiss(id: number) { this.svc.remove(id); }
  
  // function to return the icon corresponding to the toast type
  icon(type: Toast['type']) {
    return { success: 'bi-check-circle-fill', danger: 'bi-x-circle-fill',
             warning: 'bi-exclamation-triangle-fill', info: 'bi-info-circle-fill' }[type];
  }
}
