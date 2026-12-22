const trades = [
  ['Roofing','Summit Roofing','Roof inspection','Replacement estimate'],
  ['Plumbing','Brook Plumbing','Faucet repair','Water heater estimate'],
  ['HVAC','Prairie HVAC','AC tune-up','Furnace estimate']
]
const el = id => document.getElementById(id)
let trade, service, time, handoff, last
function start(i) {
  trade = trades[i]
  service = time = last = ''
  handoff = false
  el('business').textContent = trade[1]
  Array.from(el('trades').children).forEach((btn,j) => btn.setAttribute('aria-pressed',j===i))
  render()
}
trades.forEach(([name],i) => {
  const button = document.createElement('button')
  button.textContent = name
  button.onclick = () => start(i)
  el('trades').append(button)
})
el('reset').onclick = () => start(trades.indexOf(trade))
function render() {
  const done = handoff || !!time
  const message = handoff ? 'I’ll flag this for a call back from the office. No visit has been booked.'
    : time ? `You’re on the schedule for ${time}. The office will see your request for ${service}.`
    : service ? 'We have two openings for your visit in Fargo. Which works better for you?'
    : `Thanks for calling ${trade[1]}. I’m Mavenu, the AI receptionist. How can I help you today?`
  // Only the fixed sample choices enter the conversation.
  const bars = [5,10,19,9,17,30,22,12,21,15,6,13,25,12,6].map(h=>`<i style="height:${h}px"></i>`).join('')
  el('chat').innerHTML = `${last ? '<p class="last">You · '+last+'</p>' : ''}
    <div class="speaker"><span class="wave" aria-hidden="true">${bars}</span>Mavenu AI</div><p>${message}</p>`
  const rows = [['Location','Fargo, ND'],['Request',service || (handoff ? 'Speak to staff' : 'Awaiting reply')],
    ['Visit',time || 'Unscheduled'],['Status',handoff ? 'Callback needed' : time ? 'Booked in demo' : service ? 'Choosing time' : 'New call']]
  el('details').innerHTML = rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')
  el('next').innerHTML = handoff ? 'Office task · Call Jordan to review the request before scheduling.'
    : time ? '<span class="badge">Scripted simulation</span> Office task · Review the sample booking and assign a technician.'
    : service ? 'The receptionist offers two sample openings.' : 'The receptionist will capture the reason for the call here.'
  const actions = el('actions')
  actions.innerHTML = `<small>${done ? 'SIMULATION COMPLETE' : service ? 'YOUR REPLY · 2 OF 2' : 'YOUR REPLY · 1 OF 2'}</small>`
  if (done) {
    actions.insertAdjacentHTML('beforeend','<a class="pilot" href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ2K38vC2HoK6PouHGaObkS1LI4xWZ6n4Zr0ae3grMbsDWcgg-PoXC1Hc-ignULRTwsCjSvV44bu">Book a free 15-minute Missed-Call Review</a><a href="#pilot" data-interest="checkup-50">$50 Google Business Profile + website checkup (24–48h)</a><button>Try again</button><button>View office summary</button>')
    actions.children[3].onclick = () => {el('reset').click();el('reset').focus()}
    actions.children[4].onclick = () => document.querySelector('.record').focus()
    wireInterest(actions)
    return
  }
  const choices = service ? ['Tuesday at 10 AM','Thursday at 2 PM'] : trade.slice(2)
  choices.concat('Have someone call me').forEach((value,i)=>{
    const button = document.createElement('button')
    button.textContent = value
    button.onclick = () => {
      last = value
      if(i===2) handoff = true
      else if(service) time = value
      else service = value
      render()
      actions.children[1].focus({preventScroll:true})
    }
    actions.append(button)
  })
}
start(0)

// A1-05: $50 checkup interest is captured distinctly in the submission.
function wireInterest(root) {
  root.querySelectorAll('[data-interest]').forEach(a => {
    a.onclick = () => {
      const sel = document.querySelector('select[name="interest_type"]')
      if (sel) sel.value = a.dataset.interest
      const note = document.getElementById('interest-note')
      if (note) note.textContent = 'You selected: $50 Google Business Profile + website checkup (24–48h). No payment is taken on this form.'
    }
  })
}
wireInterest(document)
