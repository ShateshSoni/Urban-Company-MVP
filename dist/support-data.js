const SupportDesk=(()=>{
  const topics=['Service quality / missed tasks','Refund request','Pricing or extra charges','Professional conduct','Cancellation or rescheduling','Other issue'];
  const timestamp=now=>now.toISOString();
  function add(ticket,role,text,now){ticket.messages.push({role,text,at:timestamp(now)});ticket.updatedAt=timestamp(now);}
  function escalate(ticket,level,now=new Date()){
    if(level==='grievance'){
      if(ticket.stage==='grievance')return ticket;
      ticket.stage='grievance';ticket.status='Grievance escalated';ticket.assignee='Meera Nair · Grievance officer (demo)';
      add(ticket,'system','Your existing ticket has been escalated to the grievance officer queue with its full conversation. No new ticket is needed. This is a demo handoff, not a live officer connection.',now);
    }else{
      if(ticket.stage==='grievance'||ticket.stage==='human')return ticket;
      ticket.stage='human';ticket.status='Awaiting human support';ticket.assignee='Ananya Rao · Support specialist (demo)';
      add(ticket,'system','Your ticket and conversation have been transferred to the human support queue. A person must review this request; the bot cannot approve a refund or make a service decision. This is a demo queue, not a live agent connection.',now);
    }
    ticket.timeline.push({event:ticket.status,at:timestamp(now)});return ticket;
  }
  function create(existing,input,now=new Date(),random=Math.random){
    const day=now.toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}).replace(/-/g,'');
    let id,attempt=0;do{id='UC-TKT-'+day+'-'+Math.floor(random()*1679616).toString(36).padStart(4,'0').toUpperCase()+(attempt?'-'+attempt:'');attempt++;}while(existing.some(t=>t.id===id));
    const ticket={id,bookingId:input.bookingId||'',topic:topics.includes(input.topic)?input.topic:'Other issue',subject:input.subject.trim(),description:input.description.trim(),stage:'bot',status:'Bot assisting',assignee:'Help assistant',createdAt:timestamp(now),updatedAt:timestamp(now),messages:[],timeline:[{event:'Ticket created',at:timestamp(now)}]};
    add(ticket,'customer',ticket.description,now);
    if(['Refund request','Professional conduct'].includes(ticket.topic))escalate(ticket,'human',now);
    else add(ticket,'bot',ticket.topic==='Pricing or extra charges'?'Review your saved labour + parts breakdown in Booking details. No extra work or charge is authorised without your approval. If a charge is disputed, choose “Talk to a person” so it can be reviewed.':ticket.topic==='Service quality / missed tasks'?'Workmanship errors are corrected at no cost. Eligible premium bookings also include one free revisit; check your booking for its claim deadline. Tell me if this helps, or I can transfer this ticket to a person.':ticket.topic==='Cancellation or rescheduling'?'You can view the booking and cancel a demo appointment from Booking details. For rescheduling or a cancellation dispute, I’ll transfer this same ticket to a person.':'Describe your issue here. If I cannot answer it, I’ll transfer this ticket and conversation to a person.',now);
    return ticket;
  }
  function reply(ticket,text,now=new Date()){
    const value=text.trim();if(!value)return ticket;add(ticket,'customer',value,now);
    if(ticket.stage==='resolved'){ticket.stage=ticket.resumeStage||'bot';ticket.status=ticket.stage==='grievance'?'Grievance escalated':ticket.stage==='human'?'Awaiting human support':'Bot assisting';ticket.timeline.push({event:'Ticket reopened',at:timestamp(now)});}
    if(ticket.stage==='human'||ticket.stage==='grievance'){add(ticket,'system','Your message was added to the same '+(ticket.stage==='human'?'support':'grievance')+' queue. There is no live agent connected in this prototype.',now);return ticket;}
    if(/refund|human|person|agent|not help|not resolve|still|complaint|misconduct|charged|overcharg/i.test(value))return escalate(ticket,'human',now);
    if(/price|pricing|labour|parts|product|cost/i.test(value))add(ticket,'bot','Open your booking’s “Labour + parts pricing” section to see the saved breakdown and customer-supplied product choices. Any additional purchase or labour needs a separate approved quote. Has this resolved your question?',now);
    else if(/revisit|missed|poor work|workmanship/i.test(value))add(ticket,'bot','Open your booking to see the free-revisit deadline and request button. Workmanship errors are corrected at no cost on every booking. If you need a person to review the work, use “Talk to a person”.',now);
    else escalate(ticket,'human',now);
    return ticket;
  }
  function resolve(ticket,now=new Date()){ticket.resumeStage=ticket.stage;ticket.stage='resolved';ticket.status='Resolved by customer';ticket.timeline.push({event:'Customer marked resolved',at:timestamp(now)});add(ticket,'system','You marked this ticket resolved. Reply to reopen it under the same ticket ID.',now);return ticket;}
  return {topics,create,reply,escalate,resolve};
})();
