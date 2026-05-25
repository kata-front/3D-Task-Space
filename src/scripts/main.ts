import ThreeController from "./canvas/ThreeController";
import "../styles/main.scss";
import StorageApi from "./storage/storageApi";
import type { Task } from "./state/store";

//const tasks = StorageApi.getTasks()

ThreeController.init();
ThreeController.createSolarSystem(StorageApi.getTasks());

let currentIdTask: number | null = null;

StorageApi.subscribe(refreshModal);

function refreshModal() {
  if (currentIdTask) {
    const task = StorageApi.getTasks().find(task => task.id === currentIdTask);
    fillModal(task!);
  }
}

function fillModal(task: Task): void {
  const modalContent = document.querySelector<HTMLElement>(".modal-content")!;
  modalContent.innerHTML = `
    <h1 class="modal-content__header">Task panel</h1>
    <h2 class="modal-content__title">${task.name}</h2>
    <p class="modal-content__description">${task.description}</p>

    <div class="modal-content__dates">
    <p class="modal-content__date">Created: ${new Date(
      task.createdAt,
    ).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })}</p>
    <p class="modal-content__date">Deadline: ${new Date(
      task.deadline,
    ).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })}</p>
    <p class="modal-content__date">Days left: ${Math.ceil((task.deadline - Date.now()) / (1000 * 60 * 60 * 24))}</p>
    </div>
    
    <p class="modal-content__date">Importance: ${task.important}</p>
    
    <div class="modal-content__done-section">
    <input type="checkbox" class="modal-content__done-section-checkbox" ${task.done ? "checked" : ""}/>
    <p class="modal-content__done-section-text">Done: ${task.done}</p>
    </div>
  `;

  document
    .querySelector<HTMLElement>(".modal-content__done-section-checkbox")
    ?.addEventListener('change', () => {
      StorageApi.compliteTask(task.id);
    });
}

document.addEventListener("showTask", (event) => {
  const eventObj = event as CustomEvent<number>;
  const modalContainer =
    document.querySelector<HTMLElement>(".modal-container")!;

  modalContainer.classList.add("active");

  const modal = document.querySelector<HTMLElement>(".modal")!;
  modal.classList.add("active");

  const idModal = eventObj.detail;
  const task = StorageApi.getTasks().find(task => task.id === idModal);

  currentIdTask = idModal;

  fillModal(task!);
});

document
  .querySelector<HTMLElement>(".close-modal")!
  .addEventListener("click", () => {
    const modalContainer =
      document.querySelector<HTMLElement>(".modal-container")!;
    const modal = document.querySelector<HTMLElement>(".modal")!;

    modalContainer.classList.remove("active");
    modal.classList.remove("active");

    document.dispatchEvent(new Event("hideTask"));
  });
