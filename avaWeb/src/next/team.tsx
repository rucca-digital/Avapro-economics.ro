import { TeamPage } from "./pages/TeamPage";
import { mount } from "./Shell";

mount(TeamPage, (t) => t.meta.team);
