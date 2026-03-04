document.addEventListener('DOMContentLoaded', () => {
  // Sidebar Toggle
  const toggleBtn = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
    });
  }

  // Modal Functionality Demo
  const modalTriggers = document.querySelectorAll('[data-bs-toggle="modal"]');
  const modalCloses = document.querySelectorAll('[data-bs-dismiss="modal"]');

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = trigger.getAttribute('data-bs-target');
      const targetModal = document.querySelector(targetId);
      if (targetModal) {
        targetModal.classList.add('show');
      }
    });
  });

  modalCloses.forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
      const modal = closeBtn.closest('.modal-overlay');
      if (modal) {
        modal.classList.remove('show');
      }
    });
  });
});
