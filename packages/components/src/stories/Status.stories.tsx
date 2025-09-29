import type { Meta, StoryObj } from '@storybook/react-vite';
import { Status } from './Status';

const meta = {
  title: 'Example/Status',
  component: Status,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    status: {control: 'number'}
  },
  args: { status: 1 },
} satisfies Meta<typeof Status>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    status: 1,
    onChangeStatus: () => undefined
  },
};

