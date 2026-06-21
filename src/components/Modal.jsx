export default function Modal({ title, content }) {
  return (
    <div className="modal fade" id="customModal">
      <div className="modal-dialog">
        <div className="modal-content p-3">

          <div className="modal-header">
            <h5>{title}</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <p>{content}</p>
          </div>

        </div>
      </div>
    </div>
  );
}