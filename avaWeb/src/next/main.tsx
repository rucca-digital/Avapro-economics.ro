import { Home } from "./pages/Home";
import { mount } from "./Shell";

mount(Home, (t) => t.meta.title);
