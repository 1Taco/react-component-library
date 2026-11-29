import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = {
    title: 'Components/Button',
    component: Button,
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        label: "Save Changes",
    },
};

export const Disabled: Story = {
    args: {
        label: "Save Changes",
        disabled: true,
    },
};

export const Loading: Story = {
    args: {
        label: "Save Changes",
        loading: true,
    },
};