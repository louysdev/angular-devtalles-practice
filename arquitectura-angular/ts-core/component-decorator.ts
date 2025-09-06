function Component(config: { selector: string; template: string }) {
  // Referencia el componente como si fuera algo interno
  return function (target: any) {
    target.prototype.selector = config.selector;
    target.prototype.template = config.template;
  };
}

// Le pasamos propiedades
@Component({
  selector: "app",
  template: "",
})
class MyComponent {
  selector!: string;
  template!: string;
  title: string = "El componente nuevo para que vean";
}
