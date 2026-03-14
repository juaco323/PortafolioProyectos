import { Application } from "@hotwired/stimulus"
import './style.css'

const application = Application.start()

// Register controllers here
import NavigationController from "./controllers/navigation_controller"
import ScrollController from "./controllers/scroll_controller"
import ThemeController from "./controllers/theme_controller"

application.register("navigation", NavigationController)
application.register("scroll", ScrollController)
application.register("theme", ThemeController)
