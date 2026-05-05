// service for managing toast notifications - displays temporary messages to users
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// interface to define the structure of a toast notification
export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'danger' | 'warning' | 'info';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private counter = 0;
  private toastsSubject = new BehaviorSubject<Toast[]>([]);
  toasts$ = this.toastsSubject.asObservable();

  // private function to display a toast with auto-dismiss after 3.5 seconds
  private show(message: string, type: Toast['type']) {
    const id = ++this.counter;
    const current = this.toastsSubject.value;
    this.toastsSubject.next([...current, { id, message, type }]);
    setTimeout(() => this.remove(id), 3500);
  }

  // public methods to display different types of toasts
  success(message: string) { this.show(message, 'success'); }
  error(message: string) { this.show(message, 'danger'); }
  warning(message: string) { this.show(message, 'warning'); }
  info(message: string) { this.show(message, 'info'); }

  // function to remove a specific toast by its ID
  remove(id: number) {
    this.toastsSubject.next(this.toastsSubject.value.filter(t => t.id !== id));
  }
}
