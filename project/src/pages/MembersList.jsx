import React from 'react';

function MembersList({ members }) {
  return (
    <div className="page">
      <h1>Members List</h1>
      <p>Total Members: {members.length}</p>
      
      {/* Members Table */}
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Subscription Plan</th>
          </tr>
        </thead>
        <tbody>
          {members.map(member => (
            <tr key={member.id}>
              <td>{member.id}</td>
              <td>{member.name}</td>
              <td>{member.email}</td>
              <td>{member.phone}</td>
              <td>{member.plan}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Show message if no members */}
      {members.length === 0 && (
        <div className="message message-error">
          No members found. Please add some members first.
        </div>
      )}
    </div>
  );
}

export default MembersList;