import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CopilotChat } from "@copilotkit/angular"; 

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })

@Component({
  selector: "app-root",
  imports: [CopilotChat], 
  standalone: true,
  template: `
    <div style="height: 100vh">
      <copilot-chat />
    </div>
  `,
})

export class App {
  protected readonly title = signal('my-copilot-app');
}
