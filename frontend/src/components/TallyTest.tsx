import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@material-ui/core'
import React, { useState } from 'react'
import { RgbColor, UdpTally } from '../domain/Tally'
import { socket } from '../hooks/useSocket'

const toHex = ({r, g, b}: RgbColor) => "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("")
const fromHex = (hex: string): RgbColor => ({
  r: parseInt(hex.slice(1, 3), 16),
  g: parseInt(hex.slice(3, 5), 16),
  b: parseInt(hex.slice(5, 7), 16),
})

type TallyTestProps = {
  tally: UdpTally
  open: boolean
  onClose: () => void
}

function TallyTest({ tally, open, onClose }: TallyTestProps) {
  const [operator, setOperator] = useState(tally.test ? toHex(tally.test.operator) : "#ff0000")
  const [stage, setStage] = useState(tally.test ? toHex(tally.test.stage) : "#0000ff")

  const send = (operatorColor: string, stageColor: string) => {
    socket.emit('tally.test', tally.name, {operator: fromHex(operatorColor), stage: fromHex(stageColor)})
  }

  // a running test follows the color pickers
  const changeOperator = (color: string) => {
    setOperator(color)
    tally.test && send(color, stage)
  }
  const changeStage = (color: string) => {
    setStage(color)
    tally.test && send(operator, color)
  }

  const colorInput = (label: string, id: string, value: string, onChange: (color: string) => void) => (
    <Box display="flex" justifyContent="space-between" alignItems="center" marginBottom={2}>
      <label htmlFor={id}>{label}</label>
      <input id={id} data-testid={id} type="color" value={value} onChange={e => onChange(e.target.value)} />
    </Box>
  )

  return (
    <Dialog fullWidth={true} maxWidth="xs" open={open} onClose={onClose}>
      <DialogTitle>Test lights of {tally.name}</DialogTitle>
      <DialogContent>
        {colorInput("Operator light", "tally-test-operator", operator, changeOperator)}
        {colorInput("Stage light", "tally-test-stage", stage, changeStage)}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} data-testid="tally-test-close">Close</Button>
        <Button disabled={!tally.test} data-testid="tally-test-stop" onClick={() => socket.emit('tally.test', tally.name, null)}>Stop test</Button>
        <Button disabled={!!tally.test || !tally.isActive()} color="primary" variant="contained" data-testid="tally-test-start" onClick={() => send(operator, stage)}>Start test</Button>
      </DialogActions>
    </Dialog>
  )
}

export default TallyTest
