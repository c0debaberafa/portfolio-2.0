import { createApp } from "vue";
import "../style.css";
import "./proposal.css";
import ProposalApp from "./ProposalApp.vue";
import { reveal } from "../reveal";

createApp(ProposalApp).directive("reveal", reveal).mount("#app");
